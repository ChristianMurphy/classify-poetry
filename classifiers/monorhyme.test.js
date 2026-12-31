import { test } from "node:test";
import { equal, ok } from "node:assert/strict";
import { classifyPoetry, monorhyme } from "../index.js";

test("all lines share the same rhyme", () => {
  const poem =
    "The lamps burn bright.\nThe birds take flight!\nWe walk at night.";
  equal(monorhyme(poem), true);
  ok(classifyPoetry(poem).includes("monorhyme"));
  equal(monorhyme("Light  \r\n\r\nNIGHT"), true);
});

test("a shared final consonant is not enough", () => {
  equal(monorhyme("cat\nhat\nboat"), false);
  equal(monorhyme("light\nrain\nnight"), false);
});

test("insufficient lines or missing pronunciations", () => {
  equal(monorhyme(""), false);
  equal(monorhyme("a single line"), false);
  equal(monorhyme("qzxqzx\nqzxqzx"), false);
  equal(monorhyme("cat\n..."), false);
  equal(monorhyme("cat\nhat 42"), false);
});
