const arrangements = {
  tile(count, width, height) {
    const columns = Math.max(1, Math.min(Math.ceil(Math.sqrt(count)), Math.floor(width / 320)))
    const rows = Math.ceil(count / columns)
    return Array.from({length: count}, (_, index) => {
      const row = Math.floor(index / columns)
      const inRow = row === rows - 1 ? count - columns * row : columns
      return {
        width: Math.floor(width / inRow), height: Math.floor(height / rows),
        left: Math.floor(width / inRow) * (index - columns * row), top: Math.floor(height / rows) * row
      }
    })
  },
  stagger(count, width, height) {
    const step = Math.min(44, width * 0.4 / count, height * 0.3 / count)
    return Array.from({length: count}, (_, index) => ({
      width: Math.floor(width * 0.6), height: Math.floor(height * 0.7),
      left: Math.floor(step * index), top: Math.floor(step * index)
    }))
  }
}
