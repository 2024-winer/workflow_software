import { createServer } from 'node:http'
import { approvalsModule } from './modules/approvals/index.js'
import { authModule } from './modules/auth/index.js'
import { executionsModule } from './modules/executions/index.js'
import { templatesModule } from './modules/templates/index.js'
import { usersModule } from './modules/users/index.js'
import { workflowsModule } from './modules/workflows/index.js'

const port = 3001

const dataMap = {
  '/health': { status: 'ok' },
  '/api/workflows': workflowsModule.list(),
  '/api/executions': executionsModule.list(),
  '/api/templates': templatesModule.list(),
  '/api/approvals': approvalsModule.listPending(),
  '/api/users': usersModule.list(),
  '/api/me': authModule.currentUser()
}

const server = createServer((request, response) => {
  const payload = dataMap[request.url as keyof typeof dataMap]

  if (!payload) {
    response.writeHead(404, { 'Content-Type': 'application/json; charset=utf-8' })
    response.end(JSON.stringify({ message: '接口不存在' }))
    return
  }

  response.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' })
  response.end(JSON.stringify(payload))
})

server.listen(port, () => {
  console.log(`workflow api listening on http://localhost:${port}`)
})
