import * as React from "react"
import { graphql, useStaticQuery } from "gatsby"
import SiteNav from "./siteNav.js"
import * as baseStyles from "./layout.module.css"
import Container from "./container.js"

const Layout = ({location, container="default", pageTitle, children }) => {
  const rootPath = `${__PATH_PREFIX__}/`
  const isRootPath = location.pathname === rootPath
  const data = useStaticQuery(graphql`
      query{
        site{
          siteMetadata{
            title
            }
              }
                }
    `)
    if (container=="default") {
      return (
          <div className={`global-wrapper`} data-is-root-path={isRootPath}>
            <SiteNav location={location} title={data.site.siteMetadata.title} />
            <Container pageTitle={pageTitle} children={children} />
            <footer>
              © {new Date().getFullYear()}, Built with
              {` `}
              <a href="https://www.gatsbyjs.com">Gatsby</a>
            </footer>
          </div>
      )
    }
    else if (container == "clebsch")
    return (
      <div className={`global-wrapper`} data-is-root-path={isRootPath}>
            <SiteNav location={location} title={data.site.siteMetadata.title} />
            <main>{children}</main>
            <footer>
              © {new Date().getFullYear()}, Built with
              {` `}
              <a href="https://www.gatsbyjs.com">Gatsby</a>
            </footer>
          </div>
    )
    else {
      return null;
    }
}

export default Layout
