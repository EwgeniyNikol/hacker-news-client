import React, { lazy, Suspense } from 'react';
import { CircularProgress, Box } from '@mui/material';
export const lazyPage = (importFunc: () => Promise<any>) => {
  const Component = lazy(importFunc);
  return (props: any) => (
    <Suspense fallback={<Box p={3}><CircularProgress /></Box>}>
      <Component {...props} />
    </Suspense>
  );
};
