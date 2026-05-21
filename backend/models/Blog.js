import mongoose from 'mongoose';

// FAQ Schema for embedded indexing
const faqSchema = new mongoose.Schema({
  question: { type: String, required: true, trim: true },
  answer: { type: String, required: true, trim: true }
});

// Structural Table of Contents Schema
const tocSchema = new mongoose.Schema({
  text: String,
  id: String,
  level: Number // 2 for h2, 3 for h3, etc.
});

const blogSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      index: true,
    },
    content: {
      type: String,
      required: true, // Stores raw markdown or HTML structure
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    status: {
      type: String,
      enum: ['Draft', 'Published', 'Archived'],
      default: 'Draft',
      index: true,
    },
    // Embedded SEO Object
    seo: {
      metaTitle: { type: String, trim: true },
      metaDescription: { type: String, trim: true },
      canonicalUrl: { type: String, trim: true },
      openGraph: {
        title: String,
        description: String,
        image: String
      }
    },
    // Array of Heading Anchors
    tableOfContents: [tocSchema],
    // Array of Structured FAQs
    faqs: [faqSchema]
  },
  {
    timestamps: true,
    versionKey: false,
  }
);

// PURE ASYNC PRE-VALIDATE HOCK (No 'next' callback to avoid Mongoose argument conflicts)
blogSchema.pre('validate', function () {
  if (this.title && (this.isModified('title') || !this.slug)) {
    this.slug = this.title
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9\s-]/g, '') // Strip special characters
      .replace(/\s+/g, '-');        // Replace spaces with hyphens
  }
});

export const Blog = mongoose.model('Blog', blogSchema);