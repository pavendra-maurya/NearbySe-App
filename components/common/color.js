export const headerName = "NEARBYse";

export const subTitleStyle = (colors) => {
  return {
    color: colors.subTitile,
    fontFamily: colors.fontFamily,
    fontSize: 12,
    paddingBottom: 2,
  };
};

export const titleStyle = (colors) => {
  return {
    color: colors.title,
    fontFamily: colors.fontFamily,
    fontSize: 14,
    paddingBottom: 2,
  };
};

export const imageStyle = (colors) => {
  return { height: 80, width: 80, margin: 10 };
};

export const cardContainerStyle = (colors) => {
  return {
    borderWidth: 1,
    borderRadius: 2,
    borderColor: "#CCC",
    flexWrap: "nowrap",
    backgroundColor: colors.card,
    shadowColor: "#000",
    shadowOffset: {
      width: -2,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 1.5,
    elevation: 3,
    overflow: "hidden",
  };
};

export const cardBodyStyle = (colors) => {
  return {
    flexDirection: "row-reverse",
    justifyContent: "space-between",
  };
};

export const cardBodyContentStyle = (colors) => {
  return {
    padding: 10,
    paddingTop: 10,
    flex: 1,
  };
};
