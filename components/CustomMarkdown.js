import ReactMarkdown from 'react-markdown'
import rehypeRaw from "rehype-raw";
import Link from 'next/link'

const CustomMarkdown = ({ children, className }) => {
  return (
    <div className={className}>
      <ReactMarkdown
        components={{
          a: props => <Link href={props.href}>{props.children}</Link>
        }}
        rehypePlugins={[rehypeRaw]}
      >
        {children}
      </ReactMarkdown>
    </div>
  )
}

export default CustomMarkdown