import { CiCircleCheck, CiCircleMinus } from "react-icons/ci";

const Plan = () => {
  return (
    <div className="w-10/12 mx-auto py-20">
      <h2 className="md:text-4xl mb-10 pl-2 border-l-4 border-[#e50914]">
        Select your plan:
      </h2>

      <div className="grid grid-col-1 md:grid-cols-3 gap-6">

        {/* Basic Plan */}
        <div className="card bg-base-200 rounded-2xl border-t-2 py-10 border-[#F9AB00]">
          <div className="card-body">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold">Basic</h2>
              <span className="text-3xl text-[#F9AB00]">Free</span>
            </div>
            <ul className="mt-6 flex flex-col gap-2 text-md">
              <li className="flex gap-2 items-center">
                <CiCircleCheck className="text-xl text-green-400" />
                <span>7-day access</span>
              </li>
              <li className="flex gap-2 items-center">
                <CiCircleCheck className="text-xl text-green-400" />
                <span>720p Resolution</span>
              </li>
              <li className="flex gap-2 items-center">
                <CiCircleMinus className="text-xl" />
                <span>Ads included</span>
              </li>
              <li className="flex gap-2 items-center">
                <CiCircleMinus className="text-xl" />
                <span>1 device only</span>
              </li>
              <li className="flex gap-2 items-center">
                <CiCircleMinus className="text-xl" />
                <span>No offline download</span>
              </li>
            </ul>
            <div className="mt-6">
              <button className="btn btn-outline border-2 border-[#F9AB00] btn-block font-thin">
                CHOOSE PLAN
              </button>
            </div>
          </div>
        </div>

        {/* Standard Plan */}
        <div className="card bg-base-200 rounded-2xl border-t-2 py-10 border-[#F06629]">
          <div className="card-body">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold">Standard</h2>
              <span className="text-3xl text-[#F06629]">$9.99/mo</span>
            </div>
            <ul className="mt-6 flex flex-col gap-2 text-md">
              <li className="flex gap-2 items-center">
                <CiCircleCheck className="text-xl text-green-400" />
                <span>Unlimited access</span>
              </li>
              <li className="flex gap-2 items-center">
                <CiCircleCheck className="text-xl text-green-400" />
                <span>1080p Full HD</span>
              </li>
              <li className="flex gap-2 items-center">
                <CiCircleCheck className="text-xl text-green-400" />
                <span>Watch on 2 devices</span>
              </li>
              <li className="flex gap-2 items-center">
                <CiCircleMinus className="text-xl" />
                <span>Offline download</span>
              </li>
              <li className="flex gap-2 items-center">
                <CiCircleMinus className="text-xl" />
                <span>Priority support</span>
              </li>
            </ul>
            <div className="mt-6">
              <button className="btn btn-outline border-2 border-[#F06629] btn-block font-thin">
                CHOOSE PLAN
              </button>
            </div>
          </div>
        </div>

        {/* Premium Plan */}
        <div className="card bg-base-200 rounded-2xl border-t-2 py-10 border-[#EB5757]">
          <div className="card-body">
            <div className="flex justify-between items-center">
              <h2 className="text-3xl font-bold">Premium</h2>
              <span className="text-3xl text-[#EB5757]">$14.99/mo</span>
            </div>
            <ul className="mt-6 flex flex-col gap-2 text-md">
              <li className="flex gap-2 items-center">
                <CiCircleCheck className="text-xl text-green-400" />
                <span>Unlimited access</span>
              </li>
              <li className="flex gap-2 items-center">
                <CiCircleCheck className="text-xl text-green-400" />
                <span>4K Ultra HD + HDR</span>
              </li>
              <li className="flex gap-2 items-center">
                <CiCircleCheck className="text-xl text-green-400" />
                <span>Watch on 4 devices</span>
              </li>
              <li className="flex gap-2 items-center">
                <CiCircleCheck className="text-xl text-green-400" />
                <span>Offline downloads</span>
              </li>
              <li className="flex gap-2 items-center">
                <CiCircleCheck className="text-xl text-green-400" />
                <span>24/7 Premium support</span>
              </li>
            </ul>
            <div className="mt-6">
              <button className="btn btn-outline border-2 border-[#EB5757] btn-block font-thin">
                CHOOSE PLAN
              </button>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Plan;
