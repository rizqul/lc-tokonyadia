import React, { useEffect, useState } from "react";
import { useParams } from "react-router";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch, RootState } from "../../../store/store";
import { fetchUserById } from "../../../features/usersSlice";

function UserDetailPage() {
  const { id } = useParams();
  const dispatch = useDispatch<AppDispatch>();
  const {
    selectedUser: user,
    isLoading,
    error,
  } = useSelector((state: RootState) => state.users);

  useEffect(() => {
    if (id) {
      dispatch(fetchUserById(id));
    }
  }, [dispatch, id]);

  return (
    <>
      <h1 className="text-2xl font-bold text-slate-900">User Detail</h1>
      <div className="flex gap-2 items-center">
        <h3 className="text-lg font-bold">{user?.fullname}</h3>
        <h3 className="text-md">({user?.role})</h3>
      </div>
      <div>{user?.address}</div>
      {error && <div>{error}</div>}
    </>
  );
}

export default UserDetailPage;
