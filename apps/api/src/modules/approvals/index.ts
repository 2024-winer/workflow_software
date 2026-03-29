export const approvalsModule = {
  listPending() {
    return [
      {
        id: 'approval_001',
        title: '高风险内容审批',
        assignee: 'manager_001',
        status: 'pending'
      }
    ]
  }
}
