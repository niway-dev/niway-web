/**
 * Build-time feature flags.
 *
 * Plain literals rather than env vars on purpose: the bundler sees a `false`
 * and drops the dead branch, so a disabled feature costs nothing to render.
 * Flipping one needs a rebuild — which is what we want for things that change
 * with a release, not per request.
 *
 * The type is widened to `boolean` so TypeScript doesn't narrow the disabled
 * branch away and report the live one as unreachable; the emitted literal is
 * still what the bundler folds against.
 */
export const features: { readonly contactForm: boolean } = {
  /**
   * Full lead-intake form in the contact section, backed by the `submitLead`
   * server function. While this is off, the section shows a plain email CTA
   * and `submitLead` refuses to write anything.
   *
   * Off until the `leads` table exists in Neon — see the README's
   * "Contact form / leads" section.
   */
  contactForm: false,
};
