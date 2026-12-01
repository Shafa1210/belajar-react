import React from "react";
import MainLayout from "../components/Layouts/MainLayout";
import Card from "../components/Elements/Card";

function Dashboard() {
  return (
    <MainLayout>
      <div className="grid sm:grid-cols-12 gap-6 h-full">
        <div className="sm:col-span-4 flex flex-col">
          <Card
            title="Total Balance"
            desc="Lorem ipsum dolor sit amet consectetur, adipisicing elit. In deleniti excepturi accusantium eveniet, quasi, expedita aspernatur minima dolor placeat voluptates laborum quis quos. Illo, quas sunt nobis soluta voluptas asperiores!"
          />
        </div>
        <div className="sm:col-span-4 flex flex-col">
          <Card
            title="Goals"
            desc="Lorem ipsum dolor sit amet consectetur, adipisicing elit. In deleniti excepturi accusantium eveniet, quasi, expedita aspernatur minima dolor placeat voluptates laborum quis quos. Illo, quas sunt nobis soluta voluptas asperiores!"
          />
        </div>
        <div className="sm:col-span-4 flex flex-col">
          <Card
            title="Upcoming Bill"
            link={true}
            desc="Lorem ipsum dolor sit amet consectetur, adipisicing elit. In deleniti excepturi accusantium eveniet, quasi, expedita aspernatur minima dolor placeat voluptates laborum quis quos. Illo, quas sunt nobis soluta voluptas asperiores!"
          />
        </div>
        <div className="sm:col-span-4 sm:row-span-2 flex flex-col">
          <Card
            title="Recent Transaction"
            link={true}
            desc="Lorem ipsum dolor sit amet consectetur, adipisicing elit. In deleniti excepturi accusantium eveniet, quasi, expedita aspernatur minima dolor placeat voluptates laborum quis quos. Illo, quas sunt nobis soluta voluptas asperiores!"
          />
        </div>
        <div className="sm:col-span-8 flex flex-col">
          <Card
            title="Statistics"
            desc="Lorem ipsum dolor sit amet consectetur, adipisicing elit. In deleniti excepturi accusantium eveniet, quasi, expedita aspernatur minima dolor placeat voluptates laborum quis quos. Illo, quas sunt nobis soluta voluptas asperiores!"
          />
        </div>
        <div className="sm:col-span-8 flex flex-col">
          <Card
            title="Expenses Breakdown"
            desc="Lorem ipsum dolor sit amet consectetur, adipisicing elit. In deleniti excepturi accusantium eveniet, quasi, expedita aspernatur minima dolor placeat voluptates laborum quis quos. Illo, quas sunt nobis soluta voluptas asperiores!"
          />
        </div>
      </div>
    </MainLayout>
  );
}

export default Dashboard;