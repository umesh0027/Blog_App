Blog Website (React + LocalStorage)

A simple blog management system built using React, Vite, TailwindCSS, and LocalStorage for persistence.
It includes Admin CRUD, Soft Delete, Trash Auto-Purge, Search, Filter, Pagination, and user-side Save Blogs functionality.


Features:-----
 Admin Panel :----->
Add New Blog
Edit / Update Blog
Soft Delete (moves to Trash)
Permanent Delete from Trash
Auto Purge (after 7 days)
Permanent Blogs (cannot be deleted)
Image Validation (JPG/PNG ≤ 1MB)


 Blog View :---->
Search by Title
Category Filter
Pagination (5 per page or 10 per page you can select)
Slider with Featured & Latest Blogs
Save Blog (LocalStorage)
Saved Blogs Page with Remove option



 Trash Features :------>
Deleted blogs stored separately
Restore from Trash
Permanent Delete (Purge)
Auto-Delete after 7 days



 Tech Stack :----->

Frontend: React + Vite
Styling: Tailwind CSS
Routing: React Router DOM
State: React Context API
Storage: LocalStorage
Notifications: react-hot-toast


How to Run :---->
npm install
npm run dev


Project runs at: http://localhost:5173
