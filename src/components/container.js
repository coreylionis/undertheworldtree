import * as React from 'react'
import * as baseStyles from "./layout.module.css"
/* This component is a wrapper for text posts and index pages which have titles. 
/  Dividing the layout this way allows per-page customisation.  
*/

const Container = ( { pageTitle, children } ) => {
    return (
        <main className={`${baseStyles.container} ${baseStyles.text}`}>
                  <h1 className={baseStyles.heading}>{pageTitle}</h1>
                  {children}
        </main>
    )
}

export default Container