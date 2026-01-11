import * as vscode from "vscode";

// 修改SCM辅助栏的待提交消息
export async function modifyPendingCommitMessage(): Promise<void> {
  // 通过 Git 扩展 API 访问 Git 仓库
  const gitExtension = vscode.extensions.getExtension("vscode.git");
  if (!gitExtension) {
    vscode.window.showErrorMessage("Git 扩展未找到");
    return;
  }

  // 激活 Git 扩展并获取 API
  const gitExtensionApi = await gitExtension.activate();
  const gitApi = gitExtensionApi._api || gitExtensionApi.getAPI(1);

  if (!gitApi) {
    vscode.window.showErrorMessage("无法获取 Git API");
    return;
  }

  // 获取当前打开工作区的所有 Git 仓库
  const repositories = gitApi.repositories;
  if (repositories.length === 0) {
    vscode.window.showErrorMessage("当前工作区没有 Git 仓库");
    return;
  }

  // 使用第一个 Git 仓库（通常就是我们要操作的那个）
  const repository = repositories[0];

  let newMsg = repository.inputBox.value;

  if (newMsg && typeof newMsg === "string") {
    if (newMsg.startsWith("```")) {
      newMsg = newMsg.substring(3);
    }
    if (newMsg.endsWith("```")) {
      newMsg = newMsg.substring(0, newMsg.length - 3);
    }
    newMsg = newMsg.trim();

    repository.inputBox.value = newMsg; // 修改仓库的输入框内容
  }
}
