import "./AddPopover.css";
import "./SubscriptionPlans.css";
import { useFetcher, useLoaderData } from "react-router-dom";
import { ManageLayout } from "../../../layouts/ManageLayout.js";
import { Id, SubscriptionPlan } from "../../../services/types.js";
import { FilterColumnHeader } from "../../../components/manage/FilterColumnHeader.js";
import { FancyInputBox } from "../../../components/input/FancyInputBox.js";
import { useEffect, useState } from "react";
import { Moment } from "../../../components/misc/Moment.js";

export function SubscriptionPlans() {
  const fetcher = useFetcher();
  const data = useLoaderData() as Id<SubscriptionPlan>[];
  const [newPlanName, setNewPlanName] = useState("");
  const [newPlanDuration, setNewPlanDuration] = useState(0);
  const [newPlanCost, setNewPlanCost] = useState(0);
  const [newPlanDescription, setNewPlanDescription] = useState("");
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  // const [loading, setLoading] = useState(false);

  useEffect(() => {
    // setLoading(false);
    setNewPlanName("");
    setNewPlanDuration(0);
    setNewPlanCost(0);
    setNewPlanDescription("");
    setSelectedIds([]);
  }, [data]);

  return <ManageLayout
    leading={selectedIds.length > 0
      ? <>
        <button type="button" className="multipart" onClick={() => setSelectedIds([])}>
          <span className="icon">close</span>
          <span className="label">Clear</span>
        </button>
        <span>{selectedIds.length} plans selected</span>
      </>
      : <></>}
    actions={selectedIds.length > 0
      ? <button type="button" className="multipart scheme-red" onClick={() => {
        if (selectedIds.length == 1) {
          fetcher.submit({}, { action: `${selectedIds[0]}`, method: "DELETE" });
          // setLoading(true);
        } else {
          fetcher.submit(selectedIds, { action: `bulk-delete`, method: "DELETE", encType: "application/json" });
          // setLoading(true);
        }
      }}>
        <span className="icon">delete</span>
        <span className="label">Delete</span>
      </button>
      : <>
        <button type="button" className="multipart add-button" popoverTarget="add-popover">
          <span className="icon">add</span>
          <span className="label">Add</span>
        </button>
        <div id="add-popover" popover="auto">
          <div className="add-sub-wrapper">
            <div className="row">
              <FancyInputBox className="plan-name" type="text" name="Plan name" support="A short, memorizable name" value={newPlanName} onInput={e => setNewPlanName(e.currentTarget.value)} />
              <FancyInputBox className="plan-duration" type="number" name="Period duration" support="Measured in days" value={newPlanDuration} onInput={e => setNewPlanDuration(e.currentTarget.valueAsNumber)} />
              <FancyInputBox className="plan-cost" type="number" name="Subscription cost" support="Cost for entire period" value={newPlanCost} onInput={e => setNewPlanCost(e.currentTarget.valueAsNumber)} />
            </div>
            <FancyInputBox name="Description" support="Describe what made this plan special" value={newPlanDescription} onInput={e => setNewPlanDescription(e.currentTarget.value)} />
            <button type="button" className="multipart no-collapse" onClick={() => {
              const form = new FormData();
              form.set("planName", newPlanName);
              form.set("price", `${newPlanCost}`);
              form.set("durationDay", `${newPlanDuration}`);
              form.set("description", newPlanDescription);
              fetcher.submit(form, { method: "POST" });
              // setLoading(true);
            }}>
              <span className="icon">check</span>
              <span className="label">Confirm</span>
            </button>
          </div>
        </div>
      </>}>
    <table className="sticky-header subscription-plans">
      <colgroup>
        <col className="select" />
        <col className="id" />
        <col className="name" />
        <col className="price" />
        <col className="duration" />
        <col className="datetime" />
        <col className="datetime" />
      </colgroup>
      <thead>
        <tr>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }} clickable={false} /></th>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>#</FilterColumnHeader></th>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Subscription</FilterColumnHeader></th>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Price</FilterColumnHeader></th>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Duration</FilterColumnHeader></th>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Created</FilterColumnHeader></th>
          <th><FilterColumnHeader filter={null} onChangeFilter={() => { }}>Last updated</FilterColumnHeader></th>
        </tr>
      </thead>
      <tbody>
        {data.map(plan => <tr key={plan.id}>
          <td className="center"><input type="checkbox" name="Select" checked={selectedIds.includes(plan.id)} onChange={() => {
            const index = selectedIds.indexOf(plan.id);
            if (index == -1) setSelectedIds([...selectedIds, plan.id]);
            else setSelectedIds([...selectedIds.slice(0, index), ...selectedIds.slice(index + 1)]);
          }} /></td>
          <td className="center">{plan.id}</td>
          <td><span>{plan.planName}</span></td>
          <td className="right"><span>{plan.price}</span></td>
          <td className="right"><span>{plan.durationDay} days</span></td>
          <td className="right"><span><Moment utc={Date.parse(plan.createdAt)} /></span></td>
          <td className="right"><span><Moment utc={Date.parse(plan.updatedAt)} /></span></td>
        </tr>)}
      </tbody>
    </table>
  </ManageLayout>
}