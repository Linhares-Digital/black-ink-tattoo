import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Yuri Pacheco — Apresentação" },
      {
        name: "description",
        content:
          "Página de apresentação de Yuri Pacheco: quem sou, o que faço e como falar comigo.",
      },
      { property: "og:title", content: "Yuri Pacheco" },
      {
        property: "og:description",
        content: "Quem sou, o que faço e como falar comigo.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <main className="mx-auto flex min-h-screen w-full max-w-2xl flex-col justify-center px-6 py-20">
        <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
          Olá, eu sou
        </p>

        <h1 className="mt-4 font-serif text-5xl leading-[1.05] tracking-tight sm:text-6xl">
          Yuri Pacheco
        </h1>

        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
          Esta é a sua página de apresentação. Troque este texto pelo que você
          faz: sua área, seu trabalho e o que alguém deveria saber sobre você em
          dez segundos.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <a
            href="mailto:voce@email.com"
            className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Enviar e-mail
          </a>
          <a
            href="https://wa.me/5500000000000"
            className="inline-flex items-center justify-center rounded-full border border-input bg-background px-6 py-3 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            WhatsApp
          </a>
        </div>

        <footer className="mt-16 border-t border-border pt-6 text-sm text-muted-foreground">
          © 2026 Yuri Pacheco
        </footer>
      </main>
    </div>
  );
}
