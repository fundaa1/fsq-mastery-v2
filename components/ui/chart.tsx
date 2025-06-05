export const BarChart = ({ children, ...props }: any) => {
  return <div {...props}>{children}</div>
}

export const Bar = ({ ...props }: any) => {
  return <rect {...props} />
}

export const XAxis = ({ ...props }: any) => {
  return null
}

export const YAxis = ({ ...props }: any) => {
  return null
}

export const CartesianGrid = ({ ...props }: any) => {
  return <g {...props} />
}

export const Tooltip = ({ ...props }: any) => {
  return <div {...props}></div>
}

export const ResponsiveContainer = ({ children, ...props }: any) => {
  return (
    <div style={{ width: "100%", height: "100%" }} {...props}>
      {children}
    </div>
  )
}

export const PieChart = ({ children, ...props }: any) => {
  return <svg {...props}>{children}</svg>
}

export const Pie = ({ children, ...props }: any) => {
  return <g {...props}>{children}</g>
}

export const Cell = ({ ...props }: any) => {
  return <path {...props} />
}

