import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { TextField, TextArea, Select } from "../components/ui/Field";

/**
 * Regression tests for the Field component typing/a11y contract:
 * explicit id support, label association, error/hint wiring.
 */
describe("Field components", () => {
  it("TextField uses an explicit id when provided", () => {
    const html = renderToStaticMarkup(
      <TextField id="phone-field" label="Phone" name="phone" value="" onChange={() => {}} />,
    );
    expect(html).toContain('id="phone-field"');
    expect(html).toContain('for="phone-field"');
  });

  it("TextField generates a deterministic fallback id (useId) and links the label", () => {
    const html = renderToStaticMarkup(<TextField label="Name" />);
    const inputId = /<input[^>]*id="([^"]+)"/.exec(html)?.[1];
    expect(inputId).toBeTruthy();
    expect(html).toContain(`for="${inputId}"`);
  });

  it("TextField associates errors via aria-describedby + aria-invalid", () => {
    const html = renderToStaticMarkup(<TextField id="f" label="Email" type="email" error="Invalid email" />);
    expect(html).toContain('aria-invalid="true"');
    expect(html).toContain('aria-describedby="f-error"');
    expect(html).toContain('id="f-error"');
    expect(html).toContain("Invalid email");
  });

  it("TextField associates hints via aria-describedby", () => {
    const html = renderToStaticMarkup(<TextField id="f" label="Email" hint="Optional" />);
    expect(html).toContain('aria-describedby="f-hint"');
    expect(html).toContain('id="f-hint"');
  });

  it("TextArea supports explicit id, required and placeholder passthrough", () => {
    const html = renderToStaticMarkup(
      <TextArea id="msg" label="Message" required placeholder="Describe the issue" defaultValue="hi" />,
    );
    expect(html).toContain('id="msg"');
    expect(html).toContain('for="msg"');
    expect(html).toContain('placeholder="Describe the issue"');
    expect(html).toContain("required");
  });

  it("Select supports explicit id, name and option children", () => {
    const html = renderToStaticMarkup(
      <Select id="area" label="Area" name="area" defaultValue="dallas">
        <option value="dallas">Dallas</option>
      </Select>,
    );
    expect(html).toContain('id="area"');
    expect(html).toContain('for="area"');
    expect(html).toContain('name="area"');
    expect(html).toContain("<option");
  });

  it("disabled state passes through to the control", () => {
    const html = renderToStaticMarkup(<TextField id="x" label="Locked" disabled />);
    expect(html).toContain("disabled");
  });
});
