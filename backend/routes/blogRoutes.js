import express from 'express';
import { createBlog, getBlogs, getBlogBySlug, updateBlog, deleteBlog } from '../controllers/blogController.js';
import { authenticateToken, authorizeRoles } from '../middleware/auth.js';

const router = express.Router();

// Publicly readable endpoints
router.get('/', getBlogs);
router.get('/:slug', getBlogBySlug);

// Management Core Protected Operations 
// CRITICAL: We pass the execution of authorizeRoles() which returns the middleware function expected by Express
router.post('/', authenticateToken, authorizeRoles('Super Admin', 'Editor', 'Author'), createBlog);
router.put('/:id', authenticateToken, authorizeRoles('Super Admin', 'Editor', 'Author'), updateBlog);
router.delete('/:id', authenticateToken, authorizeRoles('Super Admin', 'Editor'), deleteBlog);

export default router;