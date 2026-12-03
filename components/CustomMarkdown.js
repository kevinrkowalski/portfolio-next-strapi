import ReactMarkdown from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import Link from 'next/link'

const CustomMarkdown = ({ children, className }) => {
  return (
    <div className={className}>
      <ReactMarkdown
        components={{
          a: ({ href, children: text }) =>
            /^https?:\/\//.test(href)
              ? <a href={href} target="_blank" rel="noopener noreferrer">{text}</a>
              : <Link href={href}>{text}</Link>
        }}
        rehypePlugins={[rehypeRaw]}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}

export default CustomMarkdown
