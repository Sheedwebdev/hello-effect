import React  from 'react';
import styled from 'styled-components';

  function HelloLog() {
    React.useEffect(() => {
      console.log("Hello!!!")
    }, []);

    return (
      <div>
        <h1>Hello!!!</h1>
      </div>
    );
  }

export default HelloLog;