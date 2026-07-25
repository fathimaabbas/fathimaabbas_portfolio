function Button({ children, href, variant = 'primary', onClick }) {
  const baseStyles =
    'inline-block px-6 py-3 rounded-full font-medium transition-all duration-200 hover:scale-105'

  const variants = {
    primary: 'bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black dark:hover:bg-gray-200',
    secondary: 'border border-black text-black hover:bg-black hover:text-white dark:border-white dark:text-white dark:hover:bg-white dark:hover:text-black',
  }

  const classes = `${baseStyles} ${variants[variant]}`

  if (href) {
    return (
      <a href={href} className={classes} onClick={onClick}>
        {children}
      </a>
    )
  }

  return (
    <button className={classes} onClick={onClick}>
      {children}
    </button>
  )
}

export default Button