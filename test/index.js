"use strict"

const assert = require("assert")
    , BibleJS = require("../lib")

// Creating an instance before init should throw a helpful error (#15)
assert.throws(
    () => new BibleJS({ language: "en" })
  , /BibleJS is not initialized/
)

// Unknown language after init should throw the language error
BibleJS.languages = {}
assert.throws(
    () => new BibleJS({ language: "xx" })
  , /Language not found/
)
delete BibleJS.languages

console.log("All tests passed.")
