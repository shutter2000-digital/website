import { ChevronRight, CircleAlert, CircleCheck, Info, TriangleAlert } from "lucide-react";
import { Button, ButtonLink } from "@/components/ui/button";
import { FieldError, FieldHint, FieldLabel, Input, Textarea } from "@/components/ui/field";
import styles from "./showcase.module.css";

const palette = [
  "white", "paper", "gray-50", "gray-100", "gray-200", "gray-300", "gray-400", "gray-500", "gray-700", "gray-900",
  "green-50", "green-200", "green-700", "green-800", "green-950", "amber-800",
  "footer-black", "footer-stone", "footer-line", "footer-cream", "footer-purple", "scrim",
  "success", "warning", "info", "destructive",
];

const surfaces = [
  ["background", "foreground"], ["card", "card-foreground"], ["primary", "primary-foreground"],
  ["secondary", "secondary-foreground"], ["muted", "muted-foreground"], ["accent", "accent-foreground"],
  ["preview-background", "preview-foreground"], ["preview-panel", "preview-panel-foreground"],
  ["viewer", "viewer-foreground"], ["footer-background", "footer-foreground"],
];

const statuses = [
  { name: "Success", message: "Example saved", Icon: CircleCheck, classes: "bg-success text-success-foreground" },
  { name: "Warning", message: "Review required", Icon: TriangleAlert, classes: "bg-warning text-warning-foreground" },
  { name: "Information", message: "Details available", Icon: Info, classes: "bg-info text-info-foreground" },
  { name: "Error", message: "Enter a reference", Icon: CircleAlert, classes: "bg-destructive text-destructive-foreground" },
];

export function DesignSystemShowcase() {
  return (
    <div className="bg-background text-foreground font-site">
      <div className={styles.content}>
        <h1>Website design system</h1>
        <section aria-labelledby="semantic-colors">
          <h2 id="semantic-colors">Semantic colors</h2>
          <ul className={styles.swatches}>
            {surfaces.map(([surface, foreground]) => (
              <li key={surface} style={{ backgroundColor: `var(--${surface})`, color: `var(--${foreground})` }}>
                <code>{surface}</code>
                <code>{foreground}</code>
              </li>
            ))}
          </ul>
          <ul className={styles.swatches}>
            {["border", "border-subtle", "input", "ring", "link-ring", "footer-ring", "media-placeholder", "viewer-scrim"].map((role) => (
              <li key={role}>
                <span aria-hidden="true" style={{ backgroundColor: `var(--${role})` }} />
                <code>{role}</code>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="palette">
          <h2 id="palette">Palette</h2>
          <ul className={styles.swatches}>
            {palette.map((color) => (
              <li key={color}>
                <span aria-hidden="true" style={{ backgroundColor: `var(--palette-${color})` }} />
                <code>{color}</code>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="typography">
          <h2 id="typography">Typography</h2>
          <div className={styles.typeSamples}>
            <p className={styles.headingSample}>Page heading</p>
            <p className={styles.sectionSample}>Section heading</p>
            <p className={styles.subheadingSample}>Subheading</p>
            <p>Public page body text</p>
            <p className={styles.footerBody}>Footer body text</p>
            <p className={styles.footerLabel}>Footer label</p>
          </div>
        </section>

        <section aria-labelledby="actions">
          <h2 id="actions">Buttons and links</h2>
          <p>Tab through the controls to inspect keyboard focus. Hover to compare pointer states.</p>
          <div className={styles.actions}>
            <Button variant="primary">Primary action</Button>
            <Button>Outline action</Button>
            <Button aria-pressed="true">Selected filter</Button>
            <Button disabled>Disabled action</Button>
            <Button variant="gallery" aria-label="Next photo">
              <ChevronRight size={18} aria-hidden="true" focusable="false" />
            </Button>
            <Button variant="gallery" aria-label="Next photo unavailable" disabled>
              <ChevronRight size={18} aria-hidden="true" focusable="false" />
            </Button>
            <ButtonLink href="#fields">Jump to fields</ButtonLink>
          </div>
        </section>

        <section id="fields" tabIndex={-1} aria-labelledby="field-examples">
          <h2 id="field-examples">Fields and validation</h2>
          <div className={styles.fields}>
            <div>
              <FieldLabel htmlFor="sample-name">Example name</FieldLabel>
              <Input id="sample-name" aria-describedby="sample-hint" />
              <FieldHint id="sample-hint">Use a synthetic value.</FieldHint>
            </div>
            <div>
              <FieldLabel htmlFor="sample-reference">Reference</FieldLabel>
              <Input id="sample-reference" aria-invalid="true" aria-describedby="sample-error" required />
              <FieldError id="sample-error">Enter the example reference.</FieldError>
            </div>
            <div>
              <FieldLabel htmlFor="sample-message">Message</FieldLabel>
              <Textarea id="sample-message" />
            </div>
            <div>
              <FieldLabel htmlFor="sample-disabled">Unavailable field</FieldLabel>
              <Input id="sample-disabled" disabled />
            </div>
          </div>
        </section>

        <section aria-labelledby="statuses">
          <h2 id="statuses">Status feedback</h2>
          <ul className={styles.statuses}>
            {statuses.map(({ name, message, Icon, classes }) => (
              <li key={name} className={classes}>
                <Icon size={18} aria-hidden="true" focusable="false" />
                <span><strong>{name}</strong> · {message}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}
