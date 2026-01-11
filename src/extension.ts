import * as vscode from "vscode";
import { modifyPendingCommitMessage } from "./util";

export function activate(context: vscode.ExtensionContext) {
  const modifyDisposable = vscode.commands.registerCommand(
    "edit-git-commit-vscode.modifyPendingCommit",
    modifyPendingCommitMessage
  );

  context.subscriptions.push(modifyDisposable);
}

// This method is called when your extension is deactivated
export function deactivate() {}

