import colors from '../colors'

function LoadingSpinner({ size = 18, color = colors.accent, style = {} }) {
  return (
    <span
      style={{
        display: 'inline-block',
        width: size,
        height: size,
        border: `2px solid rgba(255,255,255,0.3)`,
        borderTopColor: color === colors.accent ? 'white' : color,
        borderRadius: '50%',
        animation: 'spin 0.7s linear infinite',
        verticalAlign: 'middle',
        ...style,
      }}
    >
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </span>
  )
}

export default LoadingSpinner
