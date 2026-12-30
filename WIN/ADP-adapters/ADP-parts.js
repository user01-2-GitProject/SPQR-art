function part(tag, properties = {}, ...children) {
  const element = Object.assign(document.createElement(tag), properties)
  element.append(...children)
  return element
}

function field(label, control) {
  return part('label', {className: 'field'}, part('span', {textContent: label}), control)
}
