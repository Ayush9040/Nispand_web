import Home from "../Views/Home";
import AboutUs from "../Views/About";
// import BusinessPage from "../Views/Business";
import Blog from "../Views/Blog";
import Contact from '../Views/ContactUs';
import TermsOfService from '../Views/TermsOfService'
import Privacy from "../Views/PrivacyPolicy";
import BusinessPage from "../Views/Business";
import DetailedBlogPage from "../Views/DetailedBlogPage";
import Disclaimer from "../Views/UserDeletionDisclaimer";


export const MainRoutes = [
  
  {
    Component: Home,
    path: "/",
    exact: true,
    route: "/",
    name: "Home",
  },
  {
    Component: Blog,
    path: "/blog",
    exact: true,
    route: "/blog",
    name: "Blog",
  },
  {
    Component: Contact,
    path: "/contact",
    exact: true,
    route: "/contact",
    name: "ContactUs",
  },
  {
    Component: BusinessPage,
    path: "/business",
    exact: true,
    route: "/business",
    name: "Business",
  },
  {
    Component: AboutUs,
    path: "/about",
    exact: true,
    route: "/about",
    name: "AboutUs",
  },
  {
    Component: DetailedBlogPage,
    path: "/blog/:itemId",
    exact: true,
    route: "/blog/:itemId",
    name: "DetailedBlogPage",
  },
  // {
  //   Component: GoogleAuth,
  //   path: "/google-auth",
  //   exact: true,
  //   route: "/google-auth",
  //   name: "GoogleAuth",
  // },
  {
    Component: TermsOfService,
    path: "/terms-condition",
    exact: true,
    route: "/terms-condition",
    name: "terms-condition",
  },
  {
    Component: Privacy,
    path: "/privacy-policy",
    exact: true,
    route: "/privacy-policy",
    name: "privacy-policy",
  },
  {
    Component: Disclaimer,
    path: "/user-deletion-disclaimer",
    exact: true,
    route: "/user-deletion-disclaimer",
    name: "Disclaimer",
  },
];
