import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn more about Sidekit and our mission to enhance developer productivity with AI-powered coding assistance.",
};

export default function AboutPage() {
  return (
    <main className="container mx-auto py-16 px-4">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">About Sidekit</h1>

        <div className="space-y-6 text-lg leading-relaxed">
          <section>
            <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
            <p className="text-muted-foreground">
              Sidekit is dedicated to empowering developers with intelligent,
              context-aware coding assistance. We believe that the future of
              software development lies in seamless collaboration between human
              creativity and AI capabilities.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">What We Do</h2>
            <p className="text-muted-foreground">
              We provide a comprehensive suite of tools and integrations that
              enhance your development workflow. From intelligent code
              suggestions to automated documentation, Sidekit helps you write
              better code, faster.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Our Technology</h2>
            <p className="text-muted-foreground">
              Built on cutting-edge AI technology, Sidekit integrates seamlessly
              with your existing development environment. Our platform supports
              multiple frameworks and languages, making it versatile enough for
              any project.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-semibold mb-4">Community Driven</h2>
            <p className="text-muted-foreground">
              We believe in the power of open collaboration. Sidekit is designed
              to grow with contributions from developers around the world,
              creating a rich ecosystem of tools and best practices.
            </p>
          </section>

          <section className="pt-8 border-t">
            <h2 className="text-2xl font-semibold mb-4">Get in Touch</h2>
            <p className="text-muted-foreground">
              Have questions or want to learn more? Check out our{" "}
              <a href="/docs" className="text-primary hover:underline">
                documentation
              </a>{" "}
              or visit our{" "}
              <a
                href="https://github.com/kerwanp/sidekit"
                className="text-primary hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub repository
              </a>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
}
