import * as vscode from "vscode";
import {
  INSTANCE_CHANGED,
  type ServiceCallResult,
} from "../language-service/src/home-assistant/reloadActions";

/** The part of the language client the commands use */
export interface RequestSender {
  sendRequest<T>(method: string, params?: unknown): Promise<T>;
}

export interface ServiceCall {
  domain: string;
  service: string;
  serviceData?: { [key: string]: any };
  /** The Home Assistant the call is for (from getReloadActions): made only on that one */
  instance?: string;
}

/** Has the language server call a service, showing in the status bar that it's under way */
export async function callService(
  client: RequestSender,
  { domain, service, serviceData, instance }: ServiceCall,
): Promise<ServiceCallResult> {
  return vscode.window.withProgress(
    {
      location: vscode.ProgressLocation.Window,
      title: `Home Assistant: calling ${domain}.${service}`,
    },
    async () => {
      try {
        return await client.sendRequest<ServiceCallResult>("callService", {
          domain,
          service,
          serviceData,
          instance,
        });
      } catch (error) {
        return { success: false, error: error.message, connectionLost: false };
      }
    },
  );
}

/**
 * Calls a service and shows how it went. With restarts, the service stops Home Assistant, so a
 * connection that ends before the answer isn't a failure. With retry, a call that wasn't made
 * because the Home Assistant instance changed offers to start again.
 */
export async function callServiceAndReport(
  client: RequestSender,
  call: ServiceCall,
  { restarts = false, retry }: { restarts?: boolean; retry?: RetryOffer } = {},
): Promise<void> {
  const name = `${call.domain}.${call.service}`;
  const result = await callService(client, call);
  if (result.success === false && result.instanceChanged) {
    await reportInstanceChanged(`Home Assistant service ${name} wasn't called`, retry);
  } else if (result.success === true) {
    void vscode.window.showInformationMessage(`Home Assistant service ${name} called!`);
  } else if (restarts && result.connectionLost) {
    void vscode.window.showInformationMessage(
      `Home Assistant stopped answering after ${name} was sent, which is normal while it restarts.`,
    );
  } else {
    void vscode.window.showErrorMessage(`Home Assistant service ${name} failed: ${result.error}`);
  }
}

/** What to offer when a call wasn't made because the Home Assistant instance changed */
export interface RetryOffer {
  label: string;
  run: () => Thenable<unknown> | Promise<unknown>;
}

/** Says that nothing was called as the instance changed, and offers retry if there is one */
export async function reportInstanceChanged(what: string, retry?: RetryOffer): Promise<void> {
  const message = `${what}: ${INSTANCE_CHANGED.charAt(0).toLowerCase()}${INSTANCE_CHANGED.slice(1)}.`;
  const choice = retry
    ? await vscode.window.showErrorMessage(message, retry.label)
    : await vscode.window.showErrorMessage(message);
  if (retry && choice === retry.label) {
    await retry.run();
  }
}
