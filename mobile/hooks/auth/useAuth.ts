import { useContext, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { User } from '../../utils/database';
import useUser from '../users/useUser';

export const useAuth = () => {
  const reduxUserData: User | null = useSelector((state: any) => state.user.userData);
  const { user: updatedUser, error, loading } = useUser({ userId: reduxUserData?.id });

 

  return { loading, user: reduxUserData, error };
};
