import React from "react";
import { Separator } from "@/components/ui/separator";

function Footer1() {
  return (
    <footer className="py-20 md:pt-28">
      <div className="container-x">
        <div className="grid grid-cols-1 md:grid-cols-4">
          <div>1</div>
          <div>2</div>
          <div>3</div>
          <div>4</div>
        </div>

        <Separator />
        <div className="">
          <div>1</div>
          <div>2</div>
        </div>
      </div>
    </footer>
  );
}

export default Footer1;
