declare module "page-flip" {
  export class PageFlip {
    constructor(el: HTMLElement, settings: Record<string, unknown>);
    loadFromHTML(pages: HTMLElement[]): void;
    on(event: string, cb: (e: { data: unknown }) => void): void;
    flipNext(): void;
    flipPrev(): void;
    destroy(): void;
  }
}
