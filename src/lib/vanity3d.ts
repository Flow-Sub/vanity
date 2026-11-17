/**
 * Lazy, typed access to the standalone Vanity WebGL runtime in `public/`.
 *
 * Keeping the generated runtime outside Vite's module graph prevents its
 * sizeable Three.js bundle from being included in the initial application
 * chunk. It is fetched only when one of the 3D sections mounts.
 */

export type VanityShowcasePick = 'everyday' | 'front' | 'shaped' | 'plus';

export interface Vanity3DStoryOptions {
  /** Override the packaging artwork used by the final scene. */
  boxFront?: string;
  /** Override the logo texture used by the packaging scene. */
  logo?: string;
}

export interface Vanity3DShowcaseOptions {
  /** Product family highlighted when the interactive finale appears. */
  pick?: VanityShowcasePick | null;
}

export type Vanity3DStoryCleanup = () => void;

export interface Vanity3DShowcaseController {
  setPick(pick: VanityShowcasePick | null): void;
  stop(): void;
}

interface Vanity3DRuntimeModule {
  start(
    root: HTMLElement,
    options?: Vanity3DStoryOptions,
  ): Promise<Vanity3DStoryCleanup>;
  startShowcase(
    root: HTMLElement,
    options?: Vanity3DShowcaseOptions,
  ): Promise<Vanity3DShowcaseController>;
}

export interface Vanity3DAssetUrls {
  runtime: string;
  boxFront: string;
  logo: string;
}

let runtimePromise: Promise<Vanity3DRuntimeModule> | null = null;

function publicUrl(relativePath: string): string {
  if (typeof document === 'undefined') {
    throw new Error('The Vanity 3D runtime can only be loaded in a browser.');
  }

  const configuredBase = import.meta.env.BASE_URL || '/';
  const normalizedBase = configuredBase.endsWith('/')
    ? configuredBase
    : `${configuredBase}/`;
  const publicBase = new URL(normalizedBase, document.baseURI);

  return new URL(`vanity-3d/${relativePath}`, publicBase).href;
}

export function getVanity3DAssetUrls(): Vanity3DAssetUrls {
  return {
    runtime: publicUrl('q3.js'),
    boxFront: publicUrl('img/box-front.webp'),
    logo: publicUrl('img/logo.webp'),
  };
}

function validateRuntime(value: unknown): Vanity3DRuntimeModule {
  const runtime = value as Partial<Vanity3DRuntimeModule> | null;

  if (
    !runtime ||
    typeof runtime.start !== 'function' ||
    typeof runtime.startShowcase !== 'function'
  ) {
    throw new Error('The Vanity 3D runtime has an invalid module shape.');
  }

  return runtime as Vanity3DRuntimeModule;
}

/** Load and cache the large WebGL bundle on demand. */
export function loadVanity3D(): Promise<Vanity3DRuntimeModule> {
  if (!runtimePromise) {
    const {runtime} = getVanity3DAssetUrls();

    runtimePromise = import(/* @vite-ignore */ runtime)
      .then(validateRuntime)
      .catch((error: unknown) => {
        // A transient fetch failure should not permanently poison later mounts.
        runtimePromise = null;
        throw error;
      });
  }

  return runtimePromise;
}

/**
 * Lightweight capability check for choosing the animated or static section.
 * Reduced-motion visitors receive the static experience by default.
 */
export function canRenderVanity3D(respectReducedMotion = true): boolean {
  if (typeof document === 'undefined' || typeof window === 'undefined') {
    return false;
  }

  if (
    respectReducedMotion &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  ) {
    return false;
  }

  try {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('webgl2');

    if (!context) return false;

    context.getExtension('WEBGL_lose_context')?.loseContext();
    return true;
  } catch {
    return false;
  }
}

function requireMarkup(root: HTMLElement, selectors: readonly string[]): void {
  const missing = selectors.filter((selector) => !root.querySelector(selector));

  if (missing.length > 0) {
    throw new Error(
      `Vanity 3D section is missing required markup: ${missing.join(', ')}`,
    );
  }
}

/** Start the long-form "Vanity Promise" manufacturing story. */
export async function start(
  root: HTMLElement,
  options: Vanity3DStoryOptions = {},
): Promise<Vanity3DStoryCleanup> {
  requireMarkup(root, ['.q3stage', 'canvas.q3c']);

  const [runtime, assets] = await Promise.all([
    loadVanity3D(),
    Promise.resolve(getVanity3DAssetUrls()),
  ]);
  const cleanup = await runtime.start(root, {
    ...options,
    boxFront: options.boxFront ?? assets.boxFront,
    logo: options.logo ?? assets.logo,
  });

  if (typeof cleanup !== 'function') {
    throw new Error('The Vanity Promise scene did not return a cleanup function.');
  }

  let stopped = false;
  return () => {
    if (stopped) return;
    stopped = true;
    cleanup();
  };
}

/** Start the scroll-driven collection showcase shown beneath the hero. */
export async function startShowcase(
  root: HTMLElement,
  options: Vanity3DShowcaseOptions = {},
): Promise<Vanity3DShowcaseController> {
  requireMarkup(root, ['.sc-stage', 'canvas.scc']);

  const runtime = await loadVanity3D();
  const controller = await runtime.startShowcase(root, options);

  if (
    !controller ||
    typeof controller.setPick !== 'function' ||
    typeof controller.stop !== 'function'
  ) {
    throw new Error('The Vanity showcase did not return a valid controller.');
  }

  let stopped = false;
  return {
    setPick(pick) {
      if (!stopped) controller.setPick(pick);
    },
    stop() {
      if (stopped) return;
      stopped = true;
      controller.stop();
    },
  };
}
