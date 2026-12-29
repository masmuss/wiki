import assert from "node:assert/strict";
import { describe, it } from "bun:test";
import { remarkPele } from "../src/lib/wiki/remark-pele.mjs";

function code(lang, value) {
  return { type: "code", lang, value };
}

describe("remarkPele", () => {
  it("replaces mermaid code blocks with static SVG markup", () => {
    const tree = {
      type: "root",
      children: [code("mermaid", "flowchart LR\n  A[Write] --> B[Render]")],
    };

    remarkPele()(tree);

    const output = tree.children[0];
    assert.equal(output.type, "html");
    assert.match(
      output.value,
      /^<figure class="pele-mermaid" data-pele-diagram>/,
    );
    assert.match(output.value, /data-pele-viewport/);
    assert.match(output.value, /data-pele-canvas><svg/);
    assert.match(output.value, /Write/);
    assert.match(output.value, /Render/);
    assert.match(
      output.value,
      /<div class="pele-mermaid-source" data-pele-source data-pagefind-ignore tabindex="0" hidden><code>flowchart LR\n {2}A\[Write\] --&gt; B\[Render\]<\/code><\/div>/,
    );
    assert.doesNotMatch(output.value, /<script/i);
  });

  it("escapes mermaid source stored for the source viewer", () => {
    const tree = {
      type: "root",
      children: [code("mermaid", 'flowchart LR\n  A["<tag> & value"] --> B')],
    };

    remarkPele()(tree);

    const output = tree.children[0].value;
    assert.match(output, /&lt;tag&gt; &amp; value/);
    assert.doesNotMatch(output, /data-pele-source[^>]*>[^<]*<tag>/);
  });

  it("leaves other code blocks and empty mermaid blocks untouched", () => {
    const tree = {
      type: "root",
      children: [code("ts", "const x = 1;"), code("mermaid", "   ")],
    };

    remarkPele()(tree);

    assert.equal(tree.children[0].type, "code");
    assert.equal(tree.children[1].type, "code");
  });

  it("renders mermaid blocks nested inside other nodes", () => {
    const tree = {
      type: "root",
      children: [
        {
          type: "blockquote",
          children: [code("mermaid", "flowchart LR\n  A --> B")],
        },
      ],
    };

    remarkPele()(tree);

    assert.equal(tree.children[0].children[0].type, "html");
  });

  it("uses a unique id prefix for each diagram on a page", () => {
    const tree = {
      type: "root",
      children: [
        code("mermaid", "flowchart LR\n  accTitle: Diagram satu\n  A --> B"),
        code("mermaid", "flowchart LR\n  accTitle: Diagram dua\n  A --> C"),
      ],
    };

    remarkPele()(tree);

    assert.match(tree.children[0].value, /id="pele-diagram-0-title"/);
    assert.match(tree.children[1].value, /id="pele-diagram-1-title"/);
  });
});
