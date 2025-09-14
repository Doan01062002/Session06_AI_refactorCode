import React, { useEffect, useState } from "react";
import "../assets/ActionPostUser.css";
import { useDispatch, useSelector } from "react-redux";
import { Post } from "../interfaces/page";
import { getCheckUser } from "../util";
import { renderPost, deletePost } from "../services/posts.service";

interface PostItem extends Post {
  checked: boolean;
}

export default function ActionPostUser() {
  const [showPostManager, setShowPostManager] = useState(false);
  const [selectAll, setSelectAll] = useState(false);

  // Định nghĩa kiểu cho state
  const reversedPosts = useSelector((state: { post: { post: Post[] } }) => state.post.post || []);
  const filterPostUser = reversedPosts.filter(
    (item: Post) => item.user_id === getCheckUser.id
  );
  const posts: PostItem[] = [...filterPostUser].reverse().map((post) => ({
    ...post,
    checked: false,
  }));
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(renderPost());
  }, [dispatch]);

  const [postItems, setPostItems] = useState<PostItem[]>(posts);

  // Chỉ cập nhật postItems khi posts thay đổi
  useEffect(() => {
    setPostItems(posts);
  }, [posts]);

  const togglePostManager = () => {
    setShowPostManager((prev: boolean) => !prev);
  };

  const handleSelectAll = () => {
    const newCheckedState = !selectAll;
    setSelectAll(newCheckedState);
    setPostItems((prevItems: PostItem[]) =>
      prevItems.map((item: PostItem) => ({ ...item, checked: newCheckedState }))
    );
  };

  const handleCheckboxChange = (id: number) => {
    setPostItems((prevItems: PostItem[]) =>
      prevItems.map((item: PostItem) =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    );
  };

  const handleDeleteSelected = () => {
    const selectedPostIds = postItems
      .filter((item: PostItem) => item.checked)
      .map((item: PostItem) => item.id);

    selectedPostIds.forEach((postId: number) => {
      dispatch(deletePost(postId));
    });

    setPostItems((prevItems: PostItem[]) => prevItems.filter((item: PostItem) => !item.checked));
    setSelectAll(false);
  };

  return (
    <>
      <div className="action-header-User">
        <div className="header">
          <h2>Posts</h2>
          <div className="header-left">
            <button>
              <span className="material-symbols-outlined">tune</span> Filter
            </button>
            <button onClick={togglePostManager}>
              <span className="material-symbols-outlined">settings</span>{" "}
              Article management
            </button>
          </div>
        </div>
        <div className="tab-menu">
          <span className="active">View by list</span>
          <span>grid view</span>
        </div>
      </div>
      {showPostManager && (
        <div className="post-manager-modal">
          <div className="modal-content">
            <div className="modal-header">
              <h3>Article management</h3>
              <button className="close-button" onClick={togglePostManager}>
                &times;
              </button>
            </div>
            <div className="modal-body">
              <button className="select-all" onClick={handleSelectAll}>
                select all
              </button>
              <div className="post-list">
                {postItems.map((item) => (
                  <div className="post-item" key={item.id}>
                    <input
                      type="checkbox"
                      id={`post${item.id}`}
                      checked={item.checked}
                      onChange={() => handleCheckboxChange(item.id)}
                    />
                    <label htmlFor={`post${item.id}`}>
                      <img src={item.image} alt={`Post ${item.id}`} />
                      <div className="post-info">
                        <p>{item.created_at}</p>
                        <small>{item.content}</small>
                      </div>
                    </label>
                  </div>
                ))}
              </div>
            </div>
            <div className="modal-footer">
              <button className="delete-button" onClick={handleDeleteSelected}>
                Delete
              </button>
              <button className="next-button">Next</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
