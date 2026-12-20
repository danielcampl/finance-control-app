import {
    Card,
    CardBody,
    Typography,
} from "@material-tailwind/react";

import { Footer } from "components/layout/Footer";
import Header from "components/layout/Header";

export default function Investimentos() {
    return (
        <Card className="bg-transparent text-ink shadow-none rounded-none px-0 lg:px-10 xl:px-44 w-full min-w-0 md:min-h-[calc(100vh-2rem)] flex flex-col gap-4 md:gap-6">
            <Header />
            <CardBody className="panel-glass flex-1 w-full p-6 md:p-8">
                <Typography className="!text-ink-muted text-[18px] font-normal md:max-w-sm">
                    Em desenvolvimento...
                </Typography>
            </CardBody>
            <Footer />
        </Card>
    )
};