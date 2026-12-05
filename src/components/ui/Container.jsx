import styles from './Container.module.css'

// コンテンツ幅（最大1200px）と左右の余白をそろえる
function Container({ className, children }) {
  return <div className={className ? `${styles.container} ${className}` : styles.container}>{children}</div>
}

export default Container
