import { Blog } from '../models/Blog.js';

// Internal utility function - NOT an Express middleware, so it has NO res or next parameters
const generateToC = (content) => {
  const toc = [];
  const headingRegex = /^(##|###)\s+(.+)$/gm;
  let match;

  while ((match = headingRegex.exec(content)) !== null) {
    const level = match[1].length; 
    const text = match[2].trim();
    const id = text
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, '')
      .replace(/\s+/g, '-');

    toc.push({ text, id, level });
  }
  return toc;
};

// CREATE BLOG
export const createBlog = async (req, res) => {
  try {
    const { title, content, status, seo, faqs } = req.body;
    
    const tableOfContents = generateToC(content);

    const finalSeo = {
      metaTitle: seo?.metaTitle || title,
      metaDescription: seo?.metaDescription || content.replace(/[#*`_\n]/g, '').substring(0, 155),
      ...seo
    };

    const newBlog = new Blog({
      title,
      content,
      status,
      author: req.user.id, 
      seo: finalSeo,
      tableOfContents,
      faqs
    });

    await newBlog.save();
    return res.status(201).json({ success: true, data: newBlog });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// GET ALL PUBLISHED BLOGS
export const getBlogs = async (req, res) => {
  try {
    const blogs = await Blog.find({ status: 'Published' })
      .populate('author', 'name email role')
      .sort({ createdAt: -1 });
    return res.status(200).json({ success: true, count: blogs.length, data: blogs });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// GET SINGLE BLOG BY SLUG
export const getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOne({ slug: req.params.slug }).populate('author', 'name email role');
    if (!blog) {
      return res.status(404).json({ success: false, message: 'Blog post not found.' });
    }
    return res.status(200).json({ success: true, data: blog });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// UPDATE BLOG
export const updateBlog = async (req, res) => {
  try {
    let blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found.' });

    if (req.user.role === 'Author' && blog.author.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized: You can only edit your own blog articles.' });
    }

    if (req.body.content) {
      req.body.tableOfContents = generateToC(req.body.content);
    }

    blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    return res.status(200).json({ success: true, data: blog });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};

// DELETE BLOG
export const deleteBlog = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found.' });

    if (req.user.role === 'Author' && blog.author.toString() !== req.user.id) {
      return res.status(403).json({ success: false, message: 'Unauthorized: You can only delete your own posts.' });
    }

    await blog.deleteOne();
    return res.status(200).json({ success: true, message: 'Blog article removed successfully.' });
  } catch (error) {
    return res.status(500).json({ success: false, message: error.message });
  }
};