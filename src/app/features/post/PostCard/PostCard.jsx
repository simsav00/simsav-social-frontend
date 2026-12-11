import { Link } from "react-router-dom";

import SmallText from   "@features/shared/SmallText";
import FluentCard from  "@features/shared/FluentCard";
import PostFooterSection from "./PostFooterSection";
import { useTranslation } from "react-i18next";
import { clsx } from "clsx";

const IMAGE_EXTENSIONS = new Set([
    "jpg", "webp", "png", "apng", "gif", "avif",
    "heic", "heif",
    "tif", "tiff", "bmp", "ico", "jxl",
    "dng", "cr2", "cr3", "nef", "arw", "raf", "orf"
]);

const VIDEO_EXTENSIONS = new Set([
    "mp4", "mov", "mkv", "avi", "webm",
    "m4v", "mpg", "mpeg",
    "3gp", "3g2",
    "ts", "mts", "m2ts",
    "flv", "f4v", "ogv"
]);

export default function PostCard({
    post,
    footer,
    options,
    className = "",
    style,
    ...props
}) {

    const { t } = useTranslation();

    const {
        username,
        profile,
        datetime,
        title,
        description,
        attachment,
        attachmentSize,
        ext,
        contentType = "post",
        postLink
    } = post;

    const {
        brighter = false,
        tight = false,
        clickToViewPost = false,
        forceFitAttachments = false,
        border = true,
        addPadding = true,
    } = options ?? {};

    if (clickToViewPost && !postLink) {
        throw new Error(
            "post.postLink is required when options.clickToViewPost is true."
        );
    }

    const mediaStyle = {
        ...(forceFitAttachments && {
            objectFit: "cover",
            aspectRatio: forceFitAttachments
        }),
        ...(attachmentSize && {
            width: `min(${attachmentSize}rem, 100%)`
        })
    };

    let media = null;

    if (IMAGE_EXTENSIONS.has(ext)) {
        media = (
            <img
                src={attachment}
                alt={t("postMedia")}
                className="block w-full mb-4 rounded-lg border-2 border-surface-3"
                style={mediaStyle}
            />
        );
    }

    if (VIDEO_EXTENSIONS.has(ext)) {
        media = (
            <video
                controls
                playsInline
                muted
                aria-label={t("postMedia")}
                preload="metadata"
                className="block w-full mb-4 rounded-lg border-2 border-surface-3"
                style={mediaStyle}
            >
                <source src={attachment} />
            </video>
        );
    }

    const content = (
        <>
            <figcaption className="my-2 whitespace-pre-line">
                {title && <h2 className="text-2xl font-bold">{title}</h2>}

                {description && (
                    <p>
                        {description}
                    </p>
                )}
            </figcaption>

            {media}
        </>
    );

    return (
        <FluentCard
            elementType="article"
            addPadding={addPadding}
            brighter={brighter}
            border={border}
            className={className}
            {...props}
        >
            <header className="flex items-center gap-2">
                {profile && (
                    <Link to={profile.link}>
                        <img
                            src={profile.avatar}
                            alt={`${username}'s profile picture`}
                            className={clsx(`
                                object-cover
                                rounded
                                border-2 border-solid border-surface-3
                                ${profile.small ? "w-8 h-8" : "w-12 h-12"}
                            `)}
                        />
                    </Link>
                )}

                <div className="flex flex-col">
                    <span className="font-bold" translate="no">
                        {username}
                    </span>

                    <SmallText>
                        <time
                            dateTime={datetime}
                            title={datetime}
                            translate="no"
                        >
                            {new Intl.DateTimeFormat(t("locale"), {

                                }).format(new Date(datetime))
                            }
                        </time>
                    </SmallText>                               
                </div>
            </header>

            {contentType === "post" && (
                clickToViewPost ? (
                    <Link to={postLink}>
                        <figure>{content}</figure>
                    </Link>
                ) : (
                    <figure>{content}</figure>
                )
            )}

            {contentType === "comment" && (
                <div className="my-2 whitespace-pre-line">
                    {description && <p>{description}</p>}
                </div>
            )}

            {footer?.enabled && (
                <footer className="flex items-center justify-between">
                    <div className="flex gap-6">
                        <PostFooterSection items={footer?.sectionLeft} />
                    </div>

                    <div className="flex gap-6">
                        <PostFooterSection items={footer?.sectionRight} />
                    </div>
                </footer>
            )}
        </FluentCard>
    );
}