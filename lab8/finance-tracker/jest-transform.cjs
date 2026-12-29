const ts = require('typescript')
module.exports = {
  process(source, fileName) {
    const compilerOptions = {
      target: ts.ScriptTarget.ES2022,
      module: ts.ModuleKind.CommonJS,
      esModuleInterop: true,
    }
    return { code: ts.transpileModule(source, { fileName, compilerOptions }).outputText }
  },
}
