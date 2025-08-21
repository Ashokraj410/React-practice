import React from 'react'



/**to remove the comment header word is reloading in every count value incease ( the  bottom function only add export -----react.memo()) */
{/*const Header = () => {
  return (
    <div>Header</div>
  )
}

export default Header */}


/**this to increase the count value don't header word re-render */

const Header = () => {
  return (
    <div>Header</div>
  )
}

export default React.memo(Header)