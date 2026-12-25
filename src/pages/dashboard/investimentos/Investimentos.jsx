import {
    Card,
    CardBody,
    Typography,
} from "@material-tailwind/react";

import { Footer } from "components/layout/Footer";
import Header from "components/layout/Header";

export default function Investimentos() {
    return (
        <Card className="bg-transparent text-ink shadow-none rounded-none px-0 lg:px-10 xl:px-44 w-full min-w-0 md:min-h-[calc(100vh-2rem)] flex flex-col gap-4">
            <Header />
            <CardBody className="panel-glass flex-1 w-full p-4 md:p-6">
                <Typography className="!text-ink-muted text-[18px] font-normal md:max-w-sm">
                    Em desenvolvimento...
                </Typography>
            </CardBody>
            <Footer />
        </Card>
    )
};