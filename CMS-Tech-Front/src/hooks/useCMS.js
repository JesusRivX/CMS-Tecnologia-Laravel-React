import { useContext } from "react";
import { CmsContext } from "../context/cmsProvider";

const useProducts = () => {
  return useContext(CmsContext);
};

export default useProducts;
