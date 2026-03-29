import { runDemoExecution } from './runtime/execute.js'

const execution = runDemoExecution()

console.log('workflow engine booted')
console.log(JSON.stringify(execution, null, 2))
