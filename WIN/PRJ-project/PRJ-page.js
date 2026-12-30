const pageStyles = {
  marble: {label: 'Marble', paper: '#f6f1e7', ink: '#2b211b', accent: '#7d1f26', onAccent: '#fff8ea'},
  oxblood: {label: 'Oxblood', paper: '#2a1013', ink: '#f0e4d0', accent: '#d9a45a', onAccent: '#2a1013'},
  olive: {label: 'Olive grove', paper: '#eceddc', ink: '#262b1c', accent: '#55652c', onAccent: '#fbfcf0'}
}

const blockKinds = {
  heading: {label: 'Heading', fields: {text: 'Welcome to the forum'}},
  text: {label: 'Text', fields: {text: 'Say what this page is for.'}},
  image: {label: 'Image', fields: {source: '', description: ''}},
  button: {label: 'Button', fields: {text: 'Learn more', link: ''}},
  list: {label: 'List', fields: {text: 'First point\nSecond point'}},
  divider: {label: 'Divider', fields: {}}
}

function webAddress(value) {
  const address = value.trim()
  if (/^(https?:\/\/|mailto:)\S+$/i.test(address)) return address
  return /^[\w-]+(\.[\w-]+)+([/?#]\S*)?$/.test(address) ? 'https://' + address : ''
}

function imageAddress(value) {
  return /^data:image\/(png|jpeg|webp|gif);base64,[\w+/=]+$/.test(value) ? value
    : /^https?:/i.test(webAddress(value)) ? webAddress(value) : ''
}

function pageHtml(project) {
  const escape = value => value.replace(/[&<>"']/g, mark => `&#${mark.charCodeAt()};`)
  const style = pageStyles[project.style]
  let headings = 0
  const draw = {
    heading: ({text}) => { const level = headings++ ? 'h2' : 'h1'; return `<${level}>${escape(text)}</${level}>` },
    text: ({text}) => text.split(/\n{2,}/).map(part => `<p>${escape(part).replaceAll('\n', '<br>')}</p>`).join('\n'),
    image: ({source, description}) => imageAddress(source)
      ? `<img src="${escape(imageAddress(source))}" alt="${escape(description)}">` : '',
    button: ({text, link}) => {
      const target = webAddress(link)
      return `<p><a class="button"${target ? ` href="${escape(target)}" target="_blank" rel="noopener"` : ''}>${escape(text)}</a></p>`
    },
    list: ({text}) => `<ul>${text.split('\n').filter(line => line.trim()).map(line => `<li>${escape(line)}</li>`).join('')}</ul>`,
    divider: () => '<hr>'
  }
  return `<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data: http: https:; style-src 'unsafe-inline'">
<title>${escape(project.name)}</title>
<style>
  body { margin: 0; background: ${style.paper}; color: ${style.ink}; font: 1.125rem/1.6 Georgia, serif }
  main { max-width: 42rem; margin: 0 auto; padding: 3rem 1.25rem }
  h1, h2 { font-family: "Palatino Linotype", Palatino, Georgia, serif; line-height: 1.15; overflow-wrap: anywhere }
  h1 { font-size: 2.6rem }
  p, li { overflow-wrap: anywhere }
  img { display: block; max-width: 100%; height: auto; margin: 1.5rem 0 }
  hr { border: 0; border-top: 1px solid ${style.accent}; margin: 2.5rem 0 }
  .button { display: inline-block; padding: .7rem 1.3rem; background: ${style.accent}; color: ${style.onAccent}; text-decoration: none }
</style>
<main>
${project.blocks.map(block => draw[block.kind](block)).filter(Boolean).join('\n')}
</main>
</html>
`
}
