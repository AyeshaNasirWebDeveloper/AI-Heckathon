import React, { ReactNode } from 'react';
import ErrorBoundary from '../utils/error_boundary';
import { logger } from '../utils/logger';

interface RootProps {
  children: ReactNode;
}

// Log any potential errors during the rendering of the Root component itself
logger.info("Docusaurus Root component rendering");

function Root({ children }: RootProps): JSX.Element {
  return (
    <ErrorBoundary>
      {children}
    </ErrorBoundary>
  );
}

export default Root;
