import assert from "node:assert/strict"
import test from "node:test"
import path from "node:path"
import ts from "typescript"

test("web consumers get typed Animated controls without installing React Native", () => {
  const file = path.resolve("consumer.ts")
  const source = `
    import {Animated} from "./build/index.js"
    const position = new Animated.ValueXY({x: 1, y: 2})
    position.setValue({x: 3, y: 4})
    position.getLayout().left.setValue(5)
    position.getTranslateTransform()[1].translateY.setValue(6)
    const opacity = new Animated.Value(0)
    const slide = Animated.timing(opacity, {toValue: 1, useNativeDriver: false, easing: t => t})
    slide.start(({finished}) => { if (finished) opacity.setValue(0) })
    slide.stop()
    opacity.setValue("invalid")
  `
  const options = {strict: true, noEmit: true, skipLibCheck: true, module: ts.ModuleKind.NodeNext, types: []}
  const host = ts.createCompilerHost(options)
  const {fileExists, readFile} = host

  host.fileExists = name => !name.includes("/node_modules/react-native/") && fileExists(name)
  host.readFile = name => name === file ? source : readFile(name)
  const program = ts.createProgram([file], options, host)
  const errors = ts.getPreEmitDiagnostics(program)

  assert.deepEqual(errors.map(error => error.code), [2345], ts.formatDiagnostics(errors, host))
  assert.equal(errors[0].start, source.indexOf('"invalid"'))
})
