import OverviewSVG from "../../assets/icons/Overview.svg?react";
import TransactionSVG from "../../assets/icons/Transaction.svg?react";
import BalanceSVG from "../../assets/icons/wallet.svg?react";
import BillSVG from "../../assets/icons/Bill.svg?react";
import ExpenseSVG from "../../assets/icons/Expancces.svg?react";
import GoalSVG from "../../assets/icons/Goal.svg?react";
import SettingSVG from "../../assets/icons/Settings.svg?react";
import DetailSVG from "../../assets/icons/chevrons-right.svg?react";
import LogoutSVG from "../../assets/icons/Icon2.svg?react";
import AdobeSVG from "../../assets/icons/Adobe.svg?react";
import FigmaSVG from "../../assets/icons/Figma.svg?react";
import FoodSVG from "../../assets/icons/Food.svg?react";
import GamepadSVG from "../../assets/icons/gamepad-2.svg?react";
import HousingSVG from "../../assets/icons/Housing.svg?react";
import MovieSVG from "../../assets/icons/Movie.svg?react";
import OtherSVG from "../../assets/icons/Other.svg?react";
import ShoppingSVG from "../../assets/icons/Shopping.svg?react";
import TransportSVG from "../../assets/icons/Transport.svg?react";
import ArrowRightSVG from "../../assets/icons/ArrowRight.svg?react";
import ArrowDownSVG from "../../assets/icons/arrow-down.svg?react";
import ArrowUpSVG from "../../assets/icons/uparrow.svg?react";
import EditSVG from "../../assets/icons/Edit.svg?react";
import MastercardSVG from "../../assets/icons/Mastercard.svg?react";
import VisaSVG from "../../assets/icons/Visa.svg?react";
import TargetSVG from "../../assets/icons/Target.svg?react";
import AwardSVG from "../../assets/icons/Award.svg?react";
import ArrowUpRightSVG from "../../assets/icons/ArrowUpRight.svg?react";

const createIcon =
  (SVGComponent) =>
  ({ size = 24, color = "currentColor", ...props }) =>
    <SVGComponent width={size} height={size} stroke={color} {...props} />;

const Icon = {
  Overview: createIcon(OverviewSVG),
  Transaction: createIcon(TransactionSVG),
  Balance: createIcon(BalanceSVG),
  Bill: createIcon(BillSVG),
  Expense: createIcon(ExpenseSVG),
  Goal: createIcon(GoalSVG),
  Setting: createIcon(SettingSVG),
  Detail: createIcon(DetailSVG),
  ChevronRight: createIcon(DetailSVG),
  Logout: createIcon(LogoutSVG),
  Adobe: createIcon(AdobeSVG),
  Figma: createIcon(FigmaSVG),
  Food: createIcon(FoodSVG),
  Gamepad: createIcon(GamepadSVG),
  Housing: createIcon(HousingSVG),
  Movie: createIcon(MovieSVG),
  Other: createIcon(OtherSVG),
  Shopping: createIcon(ShoppingSVG),
  Transport: createIcon(TransportSVG),
  ArrowRight: createIcon(ArrowRightSVG),
  ArrowDown: createIcon(ArrowDownSVG),
  ArrowUp: createIcon(ArrowUpSVG),
  Edit: createIcon(EditSVG),
  Mastercard: createIcon(MastercardSVG),
  Visa: createIcon(VisaSVG),
  Target: createIcon(TargetSVG),
  Award: createIcon(AwardSVG),
  ArrowUpRight: createIcon(ArrowUpRightSVG),
};

export default Icon;