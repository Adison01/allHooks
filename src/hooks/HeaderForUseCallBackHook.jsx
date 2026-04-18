import React from "react";

const HeaderForUseCallBackHook = () => {
  console.log("Header component rendered");
  return (
    <div>
      <h4>Header</h4>
    </div>
  );
};

export default React.memo(HeaderForUseCallBackHook);
