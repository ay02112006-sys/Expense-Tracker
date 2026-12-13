import Icon from './Icon'

// Explain the result without rounding the attendance percentage.
function message({ skip, needed }) {
  if (skip !== undefined) return `You can skip ${skip} more ${skip === 1 ? 'class' : 'classes'}.`
  if (needed === null) return 'You cannot reach 100% after an absence. Attend every remaining class.'
  if (needed !== undefined) {
    return `You must attend ${needed} more ${needed === 1 ? 'class' : 'classes'} in a row to reach your target.`
  }
  return 'Mark a class to see how many you can skip.'
}

export default function BunkAdvice({ result }) {
  return (
    <p className="advice">
      <Icon name={result.skip > 0 ? 'present' : 'info'} size={17} />
      {message(result)}
    </p>
  )
}
