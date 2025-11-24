import { Navigate, type RouteObject } from 'react-router-dom';

import { lazy } from 'react';
import { APP_ROUTES } from '../constants/path';

const AppLayout = lazy(() => import('../layouts/AppLayout'));
const Blog = lazy(() => import('../../modules/app/blog/Blog'));
const CreateBlog = lazy(
  () => import('../../modules/app/create-blog/CreateBlog')
);
const EditBlog = lazy(() => import('../../modules/app/create-blog/CreateBlog'));
const BlogDetail = lazy(
  () => import('../../modules/app/blog/blog-detail/BlogDetail')
);

const AppRoutes: RouteObject = {
  children: [
    {
      element: <AppLayout />,
      children: [
        { path: APP_ROUTES.BLOG, element: <Blog /> },
        {
          index: true,
          element: <Navigate to={`/${APP_ROUTES.BLOG}`} replace />,
        },
        { path: APP_ROUTES.CREATE_BLOG, element: <CreateBlog /> },
        { path: `${APP_ROUTES.EDIT_BLOG}/:id`, element: <EditBlog /> },
        { path: `${APP_ROUTES.BLOG_DETAIL}/:id`, element: <BlogDetail /> },
      ],
    },
  ],
};

export default AppRoutes;
