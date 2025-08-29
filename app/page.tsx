import { promises as fs } from "fs"
import path from "path"
import MarkdownRenderer from "@/components/markdown-renderer"
import DocNavigator from "@/components/doc-navigator"
import { AnimatedMenu } from "@/components/animated-menu"
import ClientWrapper from "@/components/client-wrapper"

export default async function HomePage() {
  const contentDir = path.join(process.cwd(), "content")
  let mdxContents: { fileName: string; content: string; id: string; title: string }[] = []

  try {
    const files = await fs.readdir(contentDir)
    mdxContents = await Promise.all(
      files
        .filter((file) => file.endsWith(".mdx"))
        .sort() // Sort files alphabetically for consistent order
        .map(async (file) => {
          const filePath = path.join(contentDir, file)
          const content = await fs.readFile(filePath, "utf8")
          const title = file
            .replace(".mdx", "")
            .replace(/-/g, " ")
            .split(" ")
            .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
            .join(" ")
          const id = file.replace(".mdx", "").toLowerCase()
          return {
            fileName: file,
            content: content,
            id,
            title,
          }
        }),
    )
  } catch (error) {
    console.error("Error reading content directory:", error)
  }

  const sectionsForNav = mdxContents.map((mdx) => ({
    id: mdx.id,
    title: mdx.title,
  }))

  return (
    <ClientWrapper>
      <div className="relative min-h-screen flex flex-col items-center justify-start bg-light-bg dark:bg-dark-bg overflow-hidden font-raleway">
        {/* Top Shadow Overlay */}
        <div className="fixed top-0 left-0 right-0 h-20 bg-gradient-to-b from-light-bg via-light-bg/80 to-transparent dark:from-dark-bg dark:via-dark-bg/80 dark:to-transparent z-10 pointer-events-none" />

        {/* Controls - Desktop Only */}
        <div className="hidden md:flex fixed top-8 right-8 items-center space-x-2 z-20">
          <AnimatedMenu 
            mdxFiles={mdxContents.map(mdx => ({ 
              id: mdx.id, 
              title: mdx.title, 
              fileName: mdx.fileName 
            }))}
            currentMdxFile={mdxContents[0]?.id || ""}
          />
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <AnimatedMenu 
            mdxFiles={mdxContents.map(mdx => ({ 
              id: mdx.id, 
              title: mdx.title, 
              fileName: mdx.fileName 
            }))}
            currentMdxFile={mdxContents[0]?.id || ""}
          />
        </div>

        {/* Main Content */}
          <div className="flex flex-col items-center mt-[96px] md:mt-[96px] pt-0 md:pt-0 z-20">
          <h1 className="text-black dark:text-white font-caveat text-[56px] font-normal leading-normal text-center">
            BudFrame!
          </h1>
          <p className="text-black dark:text-white font-raleway text-[24px] font-normal leading-normal text-center mt-4">
            Build ur docs framework
          </p>
        </div>

        {/* Doc Navigator */}
        {mdxContents.length > 0 && <DocNavigator sections={sectionsForNav} />}

        {/* MDX Content Section */}
        <div className="mt-16 w-full max-w-3xl px-4 pb-16 z-20 text-neutral-900 dark:text-neutral-100">
          {mdxContents.length > 0 ? (
            mdxContents.map((mdx, index) => (
              <div key={index} id={mdx.id} className="mb-12">
                <h2 className="text-2xl font-bold mb-4 capitalize text-neutral-900 dark:text-neutral-100">
                  {mdx.fileName.replace(".mdx", "").replace(/-/g, " ")}
                </h2>
                <MarkdownRenderer content={mdx.content} />
              </div>
            ))
          ) : (
            <p className="text-center text-neutral-500 dark:text-neutral-400">No documentation content found.</p>
          )}
        </div>

        <div className="fixed bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-light-bg via-light-bg/80 to-transparent dark:from-dark-bg dark:via-dark-bg/80 dark:to-transparent z-10 pointer-events-none" />
      </div>
    </ClientWrapper>
  )
}
