import ReactMarkdown from 'react-markdown';

// Renderiza solo formato en línea: negrita, cursiva y enlaces.
// Ignora títulos, listas, imágenes y HTML crudo, así un texto mal
// escrito no puede romper el diseño de la página.
export default function InlineMarkdown({ children }: { children: string }) {
  return (
    <ReactMarkdown
      allowedElements={['p', 'strong', 'em', 'a']}
      unwrapDisallowed
      components={{
        // El <p> lo pone quien llama; así evitamos un <p> dentro de otro <p>
        p: ({ children }) => <>{children}</>,
        a: ({ href, children }) => {
          const external = href?.startsWith('http');
          return (
            <a
              href={href}
              className="text-blue-600 underline hover:text-blue-700"
              {...(external && {
                target: '_blank',
                rel: 'noopener noreferrer',
              })}
            >
              {children}
            </a>
          );
        },
      }}
    >
      {children}
    </ReactMarkdown>
  );
}