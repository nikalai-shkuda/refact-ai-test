import { Box, Button, Grid } from "@mui/material";
import AnnouncementIcon from "@mui/icons-material/Announcement";
import UserCard from "../dashboard/UserCard";
import ConversionCard from "../dashboard/ConversionCard";
import HolidaysCard from "../dashboard/HolidaysCard";
import UpcomingBirthday from "../dashboard/UpcomingBirthday";
import FeedCard from "../dashboard/FeedCard";
import Gallery from "../dashboard/Gallery";
import TwitterFeeds from "../dashboard/TwitterFeeds";
import Suggestions from "../dashboard/Suggestions";
import Stories from "../dashboard/Stories";

export default function MainContent() {
  return (
    <Box
      sx={{
        flex: 1,
        p: { xs: 2, md: 3 },
        background: "#f5f6fa",
        minHeight: "100vh",
      }}
    >
      {/* Header/Hero - not part of the grid */}
      <Box
        sx={{
          background: "linear-gradient(90deg, #2563eb 0%, #1e40af 100%)",
          borderRadius: 2,
          p: { xs: 2, md: 3 },
          color: "white",
          mb: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <Box>
            <h2 style={{ margin: 0, fontSize: "1.5rem", fontWeight: "bold" }}>
              Hello Devs !
            </h2>
            <p style={{ margin: 0, opacity: 0.9 }}>
              We are on a mission to help developers like you to build beautiful
              projects for FREE.
            </p>
          </Box>
          <Button
            variant="contained"
            sx={{
              backgroundColor: "rgba(255, 255, 255, 0.2)",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.3)",
              },
              color: "white",
              textTransform: "none",
              fontWeight: "bold",
            }}
            startIcon={<AnnouncementIcon />}
          >
            Announcements
          </Button>
        </Box>
      </Box>

      <Box
        display="grid"
        gridTemplateColumns="repeat(auto-fit, minmax(300px, 1fr))"
        gap={2}
        sx={{
          "& > *": {
            height: "100%",
          },
        }}
      >
        <UserCard />
        <ConversionCard />
        <HolidaysCard />

        <UpcomingBirthday />
        <FeedCard />
        <Stories />

        <Gallery />
        <TwitterFeeds />
        <Suggestions />
      </Box>
    </Box>
  );
}
