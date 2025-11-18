import { Button } from "@chakra-ui/react";
import { acceptJob, rejectJob } from "../../api/job.ts";
import { useWorker } from "../../hooks/worker/useWorker.tsx";
import { useState } from "react";
import { useJobs } from "../../hooks/jobs/useJobs.tsx";
import SimpleDialog from "../SimpleDialog.tsx";
import type { Job } from "../../model/Job.ts";

type ActionsProps = {
  job: Job;
};

const Actions = ({ job }: ActionsProps) => {
  const { worker } = useWorker();
  const { setSelectedJobIndex } = useJobs();

  const [isLoadingAccept, setIsLoadingAccept] = useState(false);
  const [isLoadingReject, setIsLoadingReject] = useState(false);
  const [showDialog, setShowDialog] = useState(false);
  const [dialogMessage, setDialogMessage] = useState("");
  const [dialogTitle, setDialogTitle] = useState("");

  const onClickReject = async () => {
    setIsLoadingReject(true);
    if (!worker?.id || !job.jobId) {
      setIsLoadingReject(false);
      openDialog("Missing worker or job information", "Error");
      return;
    }
    const response = await rejectJob(worker.id, job.jobId);
    setIsLoadingReject(false);
    if (response.success) {
      openDialog("Successfully rejected job", "Success");
    } else {
      openDialog(response.message, "Error");
    }
  };

  const openDialog = (message: string, title: string) => {
    setDialogMessage(message);
    setDialogTitle(title);
    setShowDialog(true);
  };

  const onClickAccept = async () => {
    setIsLoadingAccept(true);
    if (!worker?.id || !job.jobId) {
      setIsLoadingAccept(false);
      openDialog("Missing worker or job information", "Error");
      return;
    }
    const response = await acceptJob(worker.id, job.jobId);
    setIsLoadingAccept(false);
    if (response.success) {
      openDialog("Successfully accepted job", "Success");
    } else {
      openDialog(response.message, "Error");
    }
  };

  return (
    <>
      <Button
        size="lg"
        variant="outline"
        colorPalette="gray"
        flex="1"
        onClick={onClickReject}
        disabled={isLoadingAccept}
        loading={isLoadingReject}
      >
        No Thanks
      </Button>
      <Button
        size="lg"
        variant="solid"
        flex="1"
        onClick={onClickAccept}
        disabled={isLoadingReject}
        loading={isLoadingAccept}
      >
        {"I'll Take It"}
      </Button>
      <SimpleDialog
        isOpen={showDialog}
        setIsOpen={setShowDialog}
        dialogTitle={dialogTitle}
        dialogMessage={dialogMessage}
        onConfirm={() => setSelectedJobIndex((prev) => prev + 1)}
      />
    </>
  );
};
export default Actions;
