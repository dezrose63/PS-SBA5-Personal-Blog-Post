
//BlogApp Class to manage blog posts
class BlogApp {
  constructor() {
    this.posts = this.loadPosts();
    this.editingPostId = null;
    this.initEventListeners();
    this.renderPosts();
  }
// 
  initEventListeners() {
    const form = document.getElementById("post-form");
    const cancelBtn = document.getElementById("cancel-btn");

    form.addEventListener("submit", (e) => this.handleFormSubmit(e));
    cancelBtn.addEventListener("click", () => this.cancelEdit());
  }
// Load posts from localStorage or use default posts
  loadPosts() {
    const savedPosts = localStorage.getItem("blog-posts");
    if (savedPosts) {
      return JSON.parse(savedPosts).map((post) => ({
        ...post,
        createdAt: new Date(post.createdAt),
      }));
    }

    // Default posts
    return [
      {
        id: "1",
        title: "Getting Started with React and TypeScript",
        content:
          "React with TypeScript provides excellent developer experience with type safety and better tooling. In this post, we'll explore the fundamentals of building modern React applications with TypeScript, covering component patterns, hooks, and best practices.",
        createdAt: new Date("2025-09-15"),
      },
        {
        id: "2",
        title: "The Future of Web Development",
        content:
          "Web development continues to evolve rapidly with new frameworks, tools, and methodologies. From server-side rendering to edge computing, we're seeing exciting innovations that are reshaping how we build and deploy web applications.",
        createdAt: new Date("2025-09-10"),
              },
      {
        id: "3",
        title: "Building Scalable Component Libraries",
        content:
          "Component libraries are essential for maintaining consistency across large applications. This post covers strategies for building reusable, maintainable component systems that can scale with your team and product requirements.",
        createdAt: new Date("2025-09-05"),
              },
    ];
  }

  savePosts() {
    localStorage.setItem("blog-posts", JSON.stringify(this.posts));
  }

  generateId() {
    return Math.random().toString(36).substr(2, 9);
  }

  /*getRandomCategory() {
    return this.categories[Math.floor(Math.random() * this.categories.length)];
  }*/

  handleFormSubmit(e) {
    e.preventDefault();

    const titleInput = document.getElementById("post-title");
    const contentInput = document.getElementById("post-content");

    const title = titleInput.value.trim();
    const content = contentInput.value.trim();

    if (!title || !content) return;

    if (this.editingPostId) {
      this.updatePost(this.editingPostId, title, content);
    } else {
      this.createPost(title, content);
    }

    this.resetForm();
    this.renderPosts();
  }

  createPost(title, content) {
    const newPost = {
      id: this.generateId(),
      title,
      content,
      createdAt: new Date(),
    };

    this.posts.unshift(newPost);
    this.savePosts();
  }

  updatePost(id, title, content) {
    const postIndex = this.posts.findIndex((post) => post.id === id);
    if (postIndex !== -1) {
      this.posts[postIndex] = {
        ...this.posts[postIndex],
        title,
        content,
      };
      this.savePosts();
    }
  }

  deletePost(id) {
    if (confirm("Are you sure you want to delete this post?")) {
      this.posts = this.posts.filter((post) => post.id !== id);
      this.savePosts();
      this.renderPosts();
    }
  }

  editPost(id) {
    const post = this.posts.find((post) => post.id === id);
    if (post) {
      this.editingPostId = id;

      document.getElementById("post-title").value = post.title;
      document.getElementById("post-content").value = post.content;
      document.getElementById("form-title").textContent = "Edit Post";
      document.getElementById("submit-btn").textContent = "Update Post";
      document.getElementById("cancel-btn").classList.remove("hidden");

      document
        .getElementById("post-form-card")
        .scrollIntoView({ behavior: "smooth" });
    }
  }

  cancelEdit() {
    this.resetForm();
  }

  resetForm() {
    this.editingPostId = null;
    document.getElementById("post-title").value = "";
    document.getElementById("post-content").value = "";
    document.getElementById("form-title").textContent = "Create New Post";
    document.getElementById("submit-btn").textContent = "Publish Post";
    document.getElementById("cancel-btn").classList.add("hidden");
  }

  formatDate(date) {
    return date.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  renderPosts() {
    const container = document.getElementById("posts-container");
    const emptyState = document.getElementById("empty-state");
    const postsCount = document.getElementById("posts-count");

    postsCount.textContent = `Recent Posts (${this.posts.length})`;

    if (this.posts.length === 0) {
      emptyState.classList.remove("hidden");
      container.innerHTML =
        '<div class="empty-state"><p>No posts yet. Create your first post above!</p></div>';
      return;
    }

    emptyState.classList.add("hidden");

    container.innerHTML = this.posts
      .map(
        (post) => `
                    <div class="post-card">
                        <div class="post-header">
                            <div style="flex: 1;">
                                <div class="post-meta">
                                    <span class="post-date">${this.formatDate(
                                      post.createdAt
                                    )}</span>
                                </div>
                                <h3 class="post-title">${this.escapeHtml(
                                  post.title
                                )}</h3>
                            </div>
                            <div class="post-actions">
                                <button 
                                    class="button button-outline button-small" 
                                    onclick="app.editPost('${post.id}')"
                                >
                                   Edit
                                </button>
                                <button 
                                    class="button button-danger button-small" 
                                    onclick="app.deletePost('${post.id}')"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                        <p class="post-content">${this.escapeHtml(
                          post.content
                        )}</p>
                    </div>
                `
      )
      .join("");
  }

  escapeHtml(text) {
    const div = document.createElement("div");
    div.textContent = text;
    return div.innerHTML;
  }
}

// Initialize the app
const app = new BlogApp();
